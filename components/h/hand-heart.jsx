import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/a5q79_b6v.css';
import '../../css/s/sc10i_soc.css';
import '../../css/f/fk8595bbi.css';
import '../../css/l/l3acadb0w.css';
import '../../css/u/uatpxx-jy.css';
import '../../css/k/kq9xfubvi.css';
import '../../css/w/w1apts0pa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="a5q79_b6v"/><path class="sc10i_soc"/><path class="fk8595bbi wm-shine"/><path class="l3acadb0w wm-k"/><path class="uatpxx-jy wm-a"/><path class="kq9xfubvi"/><path class="w1apts0pa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:hand-heart"} {...others} />);
}

export default Component;
