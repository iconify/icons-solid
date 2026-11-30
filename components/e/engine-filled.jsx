import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tfqvzjlqc.css';
import '../../css/n/n7nfatbqe.css';
import '../../css/y/y5x3pks_q.css';
import '../../css/s/swjxvxm1w.css';
import '../../css/t/tynl886rr.css';
import '../../css/h/h8mon6b_i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tfqvzjlqc"/><path class="n7nfatbqe"/><path class="y5x3pks_q"/><path class="swjxvxm1w"/><path class="tynl886rr"/><path class="h8mon6b_i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:engine-filled"} {...others} />);
}

export default Component;
