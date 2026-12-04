import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dcgz0gwdw.css';
import '../../css/q/qm684vbzq.css';
import '../../css/z/zwqk2vg2r.css';

const viewBox = {"width":512,"height":512};
const content = `<circle class="dcgz0gwdw"/><path class="qm684vbzq"/><path class="zwqk2vg2r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:sable-matrix"} {...others} />);
}

export default Component;
