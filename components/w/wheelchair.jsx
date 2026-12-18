import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vc4zl91lj.css';
import '../../css/l/ljeug_blc.css';
import '../../css/a/aq_140b3q.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vc4zl91lj"/><path class="ljeug_blc"/><path class="aq_140b3q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:wheelchair"} {...others} />);
}

export default Component;
