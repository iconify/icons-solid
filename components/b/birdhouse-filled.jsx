import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vb9kunb6o.css';
import '../../css/n/no7go2bum.css';
import '../../css/s/svm24sbvp.css';
import '../../css/o/oiu-3i4pj.css';
import '../../css/l/lj-ueubsc.css';
import '../../css/h/h39yw0bfu.css';
import '../../css/o/o8od38cnm.css';
import '../../css/x/x7l62dbxq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vb9kunb6o"/><path class="no7go2bum"/><path class="svm24sbvp"/><path class="oiu-3i4pj"/><path class="lj-ueubsc"/><path class="h39yw0bfu"/><path class="o8od38cnm"/><path class="x7l62dbxq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:birdhouse-filled"} {...others} />);
}

export default Component;
