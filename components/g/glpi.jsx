import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cgr4r9b6a.css';
import '../../css/q/q4zkbbvnb.css';
import '../../css/f/fgai8oblb.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="cgr4r9b6a"/><path class="q4zkbbvnb"/><path class="fgai8oblb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:glpi"} {...others} />);
}

export default Component;
