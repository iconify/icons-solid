import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s1_tlernm.css';
import '../../css/s/s368qvblr.css';
import '../../css/u/urc3cegrj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="s1_tlernm"/><circle class="s368qvblr"/><path class="urc3cegrj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:autoplay"} {...others} />);
}

export default Component;
