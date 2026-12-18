import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/u/ua3ozl9ed.css';
import '../../css/w/wik5-wbax.css';
import '../../css/o/o9c7rl63l.css';
import '../../css/a/a5h8y9ymp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="ua3ozl9ed"/><path class="wik5-wbax"/><path class="o9c7rl63l"/><path class="a5h8y9ymp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cookie"} {...others} />);
}

export default Component;
