import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uzd4ezirw.css';
import '../../css/x/xx51mfhpq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="uzd4ezirw"/><path class="xx51mfhpq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:information-circle-duo-stroke"} {...others} />);
}

export default Component;
