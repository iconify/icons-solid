import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/isigs5bnv.css';
import '../../css/l/lj-ohqbbc.css';
import '../../css/s/sxcgldy9x.css';
import '../../css/q/qijejohfa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="isigs5bnv wm-shadow"/><path class="lj-ohqbbc wm-shadow"/><path class="sxcgldy9x"/><path class="qijejohfa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:postcard"} {...others} />);
}

export default Component;
