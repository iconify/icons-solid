import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r9o5lqgpd.css';
import '../../css/u/u2_jvcbjo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r9o5lqgpd"/><path class="u2_jvcbjo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:plus-duo-stroke"} {...others} />);
}

export default Component;
