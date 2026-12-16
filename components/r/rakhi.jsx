import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wqiq89fcp.css';
import '../../css/k/kdqfhgbut.css';
import '../../css/s/soj9czyae.css';
import '../../css/b/btyldueir.css';
import '../../css/h/h8r7pjb7n.css';
import '../../css/m/mlz3rejeu.css';
import '../../css/b/bxrgkxb5g.css';
import '../../css/l/la3ntebzg.css';
import '../../css/q/qin5iobam.css';
import '../../css/p/pp80_-bem.css';
import '../../css/q/q2wrlbccm.css';
import '../../css/q/qplqzhsxb.css';
import '../../css/b/bed7q6bua.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-shadow wqiq89fcp"/><path class="kdqfhgbut wm-a"/><path class="soj9czyae wm-a"/><path class="btyldueir wm-k"/><path class="h8r7pjb7n wm-k"/><path class="mlz3rejeu wm-k"/><path class="bxrgkxb5g wm-k"/><path class="la3ntebzg wm-k"/><path class="qin5iobam wm-k"/><path class="pp80_-bem wm-k"/><path class="q2wrlbccm wm-k"/><path class="qplqzhsxb wm-k"/><path class="bed7q6bua wm-s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:rakhi"} {...others} />);
}

export default Component;
