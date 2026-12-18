import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sgqqb2b5j.css';
import '../../css/b/blalmlb3v.css';
import '../../css/u/utrhacbou.css';
import '../../css/q/qrqqiocxs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="sgqqb2b5j"/><path class="blalmlb3v"/><path class="utrhacbou"/><path class="qrqqiocxs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:archive-book"} {...others} />);
}

export default Component;
