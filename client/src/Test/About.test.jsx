import { describe, it, expect } from "vitest";
import { render,screen } from "@testing-library/react";
import About from "../Components/About";
import React from "react";

describe("About",()=>
{
    it("Should render the About Components",()=>{
        render(<About/>);
        const aboutEle = screen.getByRole("heading",{level:1});
        expect(aboutEle).toBeDefined();
    });
    it("Should have the text about",()=>{
        render(<About/>);
        const text = screen.queryByText(/about/i);
        expect(text).toBeDefined();
    });
    it("Should have the image",()=>{
        render(<About/>);
        const image = screen.getByAltText('devimage');
        expect(image).toBeDefined();
    });
    it("Should have the image",()=>{
        render(<About/>);
        const alt = screen.getByAltText('devimage');
        expect(alt).toBeDefined();
    });
    
});
