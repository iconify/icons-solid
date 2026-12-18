import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qnljo_z0r.css';
import '../../css/i/ix_ofzbtm.css';
import '../../css/m/m4n8v6bbt.css';
import '../../css/r/r30u2fyag.css';
import '../../css/c/cp4senzml.css';
import '../../css/e/engx5sbbh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="qnljo_z0r"/><path class="ix_ofzbtm"/><path class="m4n8v6bbt"/><path class="r30u2fyag"/><path class="cp4senzml"/><path class="engx5sbbh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:graph-hub"} {...others} />);
}

export default Component;
