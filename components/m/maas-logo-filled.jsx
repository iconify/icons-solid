import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qysl8drky.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qysl8drky"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:maas-logo-filled"} {...others} />);
}

export default Component;
