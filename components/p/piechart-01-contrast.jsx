import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cu3y7oyyc.css';
import '../../css/e/elvgm9e2m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cu3y7oyyc"/><path class="elvgm9e2m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:piechart-01-contrast"} {...others} />);
}

export default Component;
