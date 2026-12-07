import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/curou_bcy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="curou_bcy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:app-window-x"} {...others} />);
}

export default Component;
