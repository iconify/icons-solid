import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/ur6zr2z3c.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ur6zr2z3c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:grok-build-solid"} {...others} />);
}

export default Component;
