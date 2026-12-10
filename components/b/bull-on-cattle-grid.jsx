import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/icst7lg_v.css';

const viewBox = {"width":15,"height":15};
const content = `<path class="icst7lg_v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pinhead:bull-on-cattle-grid"} {...others} />);
}

export default Component;
