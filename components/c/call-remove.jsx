import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n97d7xeyd.css';
import '../../css/k/k7x5t9b-j.css';
import '../../css/u/ui4ew1bvn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n97d7xeyd"/><path class="k7x5t9b-j"/><path class="ui4ew1bvn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:call-remove"} {...others} />);
}

export default Component;
