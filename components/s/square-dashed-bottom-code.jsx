import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ok4k5fplu.css';
import '../../css/m/mcy1d9ynx.css';
import '../../css/c/c7mssqb1q.css';
import '../../css/a/a14rjhbhb.css';
import '../../css/p/pa_4e3bgz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ok4k5fplu"/><path class="mcy1d9ynx"/><path class="c7mssqb1q"/><path class="a14rjhbhb"/><path class="pa_4e3bgz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-dashed-bottom-code"} {...others} />);
}

export default Component;
