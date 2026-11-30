import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkaixlj3s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dkaixlj3s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:meilisearch-logo-filled"} {...others} />);
}

export default Component;
