import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i_nesabmu.css';
import '../../css/y/ynl_jlx0n.css';
import '../../css/e/eumsvp6nc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i_nesabmu"/><path class="ynl_jlx0n"/><circle class="eumsvp6nc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:nft"} {...others} />);
}

export default Component;
