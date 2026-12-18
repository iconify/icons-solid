import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v7ktr6l0a.css';
import '../../css/d/dgjuzrbfh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="v7ktr6l0a"/><path class="dgjuzrbfh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:information-circle-contrast"} {...others} />);
}

export default Component;
