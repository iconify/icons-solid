import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z3hrvul-s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="z3hrvul-s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:line-start-triangle-solid"} {...others} />);
}

export default Component;
