import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v4b-6_bex.css';
import '../../css/z/zi4i04bdi.css';
import '../../css/o/odx_lab8a.css';
import '../../css/h/hx25rlb2u.css';
import '../../css/a/a9nj5hbth.css';
import '../../css/s/s_lt116qf.css';
import '../../css/o/og5l9bbij.css';
import '../../css/a/aapqfdb7s.css';
import '../../css/c/c1dsw07-g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="v4b-6_bex"/><path class="zi4i04bdi"/><path class="odx_lab8a"/><path class="hx25rlb2u"/><path class="v4b-6_bex"/><path class="a9nj5hbth"/><path class="s_lt116qf"/><path class="og5l9bbij"/><path class="aapqfdb7s"/><path class="c1dsw07-g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bus-front-duotone"} {...others} />);
}

export default Component;
