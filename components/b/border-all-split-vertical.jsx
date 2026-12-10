import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cgrx9o5-t.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cgrx9o5-t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:border-all-split-vertical"} {...others} />);
}

export default Component;
