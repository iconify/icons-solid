import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ilu8l8b1j.css';
import '../../css/b/bs2if1b3m.css';
import '../../css/w/w2er3cbph.css';
import '../../css/v/vuoitc2tr.css';
import '../../css/b/bgivxkbao.css';
import '../../css/d/d49s1obvc.css';
import '../../css/w/w8b8-r7qb.css';
import '../../css/c/c4jg3ouik.css';
import '../../css/q/q_qopob4d.css';
import '../../css/v/vi5laeqlh.css';
import '../../css/a/ag-mgdc0d.css';
import '../../css/r/r5oli-s6l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ilu8l8b1j wm-shadow"/><path class="bs2if1b3m wm-k"/><path class="w2er3cbph wm-k"/><path class="vuoitc2tr wm-k"/><path class="bgivxkbao wm-k"/><path class="d49s1obvc wm-k"/><path class="w8b8-r7qb wm-shine"/><path class="c4jg3ouik wm-a"/><path class="q_qopob4d wm-s"/><path class="vi5laeqlh wm-s"/><path class="ag-mgdc0d wm-s"/><path class="r5oli-s6l wm-s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:clock-plus"} {...others} />);
}

export default Component;
