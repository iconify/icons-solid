import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/egw6owh4q.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="egw6owh4q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:delete-dustbin-01-solid"} {...others} />);
}

export default Component;
