import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sct9y0xjj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sct9y0xjj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:apache-couchdb-logo-filled"} {...others} />);
}

export default Component;
