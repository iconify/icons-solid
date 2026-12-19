import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tdq6r09yx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tdq6r09yx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:plane-delivery"} {...others} />);
}

export default Component;
