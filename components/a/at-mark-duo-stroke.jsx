import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v5n19acaz.css';
import '../../css/m/m_a-rrwii.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="v5n19acaz"/><path class="m_a-rrwii"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:at-mark-duo-stroke"} {...others} />);
}

export default Component;
