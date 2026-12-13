import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mlh5dr08r.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mlh5dr08r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:huggingface-solid"} {...others} />);
}

export default Component;
