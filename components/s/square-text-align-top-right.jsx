import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gu5f5v_ls.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gu5f5v_ls"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:square-text-align-top-right"} {...others} />);
}

export default Component;
