import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uzd4ezirw.css';
import '../../css/f/f_1pk00tt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="uzd4ezirw"/><path class="f_1pk00tt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:question-mark-circle-duo-stroke"} {...others} />);
}

export default Component;
