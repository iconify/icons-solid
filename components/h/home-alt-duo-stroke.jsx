import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x0hqe5b9q.css';
import '../../css/d/d8c9weblv.css';
import '../../css/e/e3kqj2kge.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="x0hqe5b9q"/><path class="d8c9weblv"/><path class="e3kqj2kge"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:home-alt-duo-stroke"} {...others} />);
}

export default Component;
