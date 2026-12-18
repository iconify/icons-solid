import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dyjvp4bhq.css';
import '../../css/i/ipy-_yp3z.css';
import '../../css/k/k9ph4l_nb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="dyjvp4bhq"/><circle class="ipy-_yp3z"/><path class="k9ph4l_nb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bike-rack"} {...others} />);
}

export default Component;
