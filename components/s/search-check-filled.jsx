import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/a/ajdut0btd.css';
import '../../css/v/vognxi5hq.css';
import '../../css/i/ik_uxnbab.css';
import '../../css/d/d-86gqbxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGWbclHJfM" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ajdut0btd"/></mask><g mask="url(#SVGWbclHJfM)"><path class="vognxi5hq"/><path class="ik_uxnbab"/></g><path class="d-86gqbxp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:search-check-filled"} {...others} />);
}

export default Component;
