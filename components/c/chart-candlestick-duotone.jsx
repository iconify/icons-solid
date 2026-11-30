import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/y/yyr7ulb8d.css';
import '../../css/f/faw2sj8yl.css';
import '../../css/b/buvsv_hvh.css';
import '../../css/e/eq8-ukuqe.css';
import '../../css/l/lcrxcp2jl.css';
import '../../css/h/hpxtkbcdp.css';
import '../../css/v/vajax-0mf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="yyr7ulb8d"/><path class="faw2sj8yl"/><path class="buvsv_hvh"/><path class="eq8-ukuqe"/><path class="lcrxcp2jl"/><path class="hpxtkbcdp"/><path class="vajax-0mf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chart-candlestick-duotone"} {...others} />);
}

export default Component;
