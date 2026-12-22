import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/ovst633mg.css';
import '../../css/q/qdpzagkxl.css';
import '../../css/n/nv1-debli.css';
import '../../css/b/bj0d4tenj.css';
import '../../css/p/pfeiboumi.css';
import '../../css/s/sgmwaacrw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ovst633mg"/><path class="qdpzagkxl"/><path class="nv1-debli"/><path class="bj0d4tenj"/><path class="pfeiboumi"/><path class="sgmwaacrw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:shield-x"} {...others} />);
}

export default Component;
