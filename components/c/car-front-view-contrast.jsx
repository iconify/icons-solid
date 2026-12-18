import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/ku3hctbql.css';
import '../../css/u/u0_wx6brx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ku3hctbql"/><path class="u0_wx6brx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:car-front-view-contrast"} {...others} />);
}

export default Component;
