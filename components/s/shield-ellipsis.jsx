import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/iqahawbpo.css';
import '../../css/m/m35mfbcap.css';
import '../../css/w/w47ulo2xj.css';
import '../../css/h/h6eamkbbu.css';
import '../../css/l/laj9hz61c.css';
import '../../css/x/x96ma9btt.css';
import '../../css/c/cwcfrqv0d.css';
import '../../css/j/j2vd2cbos.css';
import '../../css/f/fei9ksbuy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="iqahawbpo wm-shadow"/><path class="m35mfbcap wm-k"/><path class="w47ulo2xj wm-k"/><path class="h6eamkbbu wm-k"/><path class="laj9hz61c wm-k"/><path class="wm-k x96ma9btt"/><path class="cwcfrqv0d wm-shine"/><path class="j2vd2cbos wm-k"/><path class="fei9ksbuy wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:shield-ellipsis"} {...others} />);
}

export default Component;
