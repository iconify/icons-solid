import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yw46kabsy.css';
import '../../css/u/u2x69wb5f.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="yw46kabsy"/><path class="u2x69wb5f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:search-contrast"} {...others} />);
}

export default Component;
