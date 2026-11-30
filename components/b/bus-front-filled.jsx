import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/t/tofywxbin.css';
import '../../css/p/prm8brchc.css';
import '../../css/c/c509xyb1b.css';
import '../../css/a/a00t-7bbw.css';
import '../../css/q/q8l9wdb8w.css';
import '../../css/v/v4b-6_bex.css';
import '../../css/z/zi4i04bdi.css';
import '../../css/h/hx25rlb2u.css';
import '../../css/a/aapqfdb7s.css';
import '../../css/c/c1dsw07-g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGkHEMyb8J" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="tofywxbin"/><path class="prm8brchc"/><path class="c509xyb1b"/><path class="a00t-7bbw"/></mask><g mask="url(#SVGkHEMyb8J)"><path class="q8l9wdb8w"/><path class="v4b-6_bex"/></g><path class="zi4i04bdi"/><path class="hx25rlb2u"/><path class="aapqfdb7s"/><path class="c1dsw07-g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bus-front-filled"} {...others} />);
}

export default Component;
