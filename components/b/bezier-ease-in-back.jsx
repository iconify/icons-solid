import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/li2a9qbos.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="li2a9qbos"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:bezier-ease-in-back"} {...others} />);
}

export default Component;
