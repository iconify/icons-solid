import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/txb-v0b0l.css';
import '../../css/b/b8jddzv8o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="txb-v0b0l"/><path class="b8jddzv8o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:chevron-right-contrast"} {...others} />);
}

export default Component;
