import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jcs_hn9tf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jcs_hn9tf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:nextdns-logo"} {...others} />);
}

export default Component;
