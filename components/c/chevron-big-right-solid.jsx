import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zdwfls80n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zdwfls80n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:chevron-big-right-solid"} {...others} />);
}

export default Component;
