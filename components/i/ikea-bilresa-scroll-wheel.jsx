import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oc4k9gedh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oc4k9gedh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:ikea-bilresa-scroll-wheel"} {...others} />);
}

export default Component;
