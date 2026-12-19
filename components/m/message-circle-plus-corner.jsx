import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kcq-afxnp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kcq-afxnp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:message-circle-plus-corner"} {...others} />);
}

export default Component;
