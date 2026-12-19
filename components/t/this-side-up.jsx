import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qq1eh--aw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qq1eh--aw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:this-side-up"} {...others} />);
}

export default Component;
