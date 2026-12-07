import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ob0bzz9ep.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ob0bzz9ep"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:square-arrow-up-right-exit"} {...others} />);
}

export default Component;
