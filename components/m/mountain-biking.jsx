import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jztz8tj6i.css';
import '../../css/h/htg-eebfn.css';
import '../../css/t/t-yt4pjxg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="jztz8tj6i"/><circle class="htg-eebfn"/><path class="t-yt4pjxg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mountain-biking"} {...others} />);
}

export default Component;
