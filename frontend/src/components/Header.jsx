import CodeExplainForm from "./forms/CodeExplainForm";

const Header = () => {
    return ( 
        <>
        <header className="flex justify-between items-center w-full max-w-4xl ">
            <h1 className="text-2xl font-bold">
                CodeSplain
            </h1>
            {/* <CodeExplainForm/> */}
        </header>
        </>
     );
}
 
export default Header;