import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/ggko4kbin.css';
import '../../css/x/x_1rq4v9a.css';
import '../../css/s/s55olbcqz.css';
import '../../css/u/unbe7cbkw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGMWjV2mbu" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ggko4kbin"/><path class="x_1rq4v9a"/></mask><g mask="url(#SVGMWjV2mbu)"><path class="s55olbcqz"/></g><path class="unbe7cbkw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-left-enter-filled"} {...others} />);
}

export default Component;
