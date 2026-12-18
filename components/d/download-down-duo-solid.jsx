import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oqwyklzwa.css';
import '../../css/b/b8zwt9lly.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oqwyklzwa"/><path class="b8zwt9lly"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:download-down-duo-solid"} {...others} />);
}

export default Component;
