import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dybgbnb2o.css';
import '../../css/g/ghtlj_brh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dybgbnb2o"/><path class="ghtlj_brh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:pencil-edit-contrast"} {...others} />);
}

export default Component;
