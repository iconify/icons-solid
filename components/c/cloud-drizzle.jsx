import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/g/gd3lfnb9j.css';
import '../../css/k/kiun1kz0k.css';
import '../../css/q/q-4956bdg.css';
import '../../css/u/u-ib8bn3k.css';
import '../../css/g/g32cpeh8z.css';
import '../../css/p/p-dyv1bqv.css';
import '../../css/d/dbgg5m2vq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="gd3lfnb9j"/><path class="kiun1kz0k"/><path class="q-4956bdg"/><path class="u-ib8bn3k"/><path class="g32cpeh8z"/><path class="p-dyv1bqv"/><path class="dbgg5m2vq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-drizzle"} {...others} />);
}

export default Component;
