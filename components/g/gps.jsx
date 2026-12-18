import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j6aycsbta.css';
import '../../css/d/d7i6or1nf.css';
import '../../css/d/dfu7tjbzj.css';
import '../../css/i/iex945b7s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j6aycsbta"/><circle class="d7i6or1nf"/><circle class="dfu7tjbzj"/><path class="iex945b7s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gps"} {...others} />);
}

export default Component;
