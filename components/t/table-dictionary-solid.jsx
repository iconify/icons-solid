import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xzyi4pb0l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xzyi4pb0l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:table-dictionary-solid"} {...others} />);
}

export default Component;
